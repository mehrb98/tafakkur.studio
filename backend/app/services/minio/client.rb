# frozen_string_literal: true

require "aws-sdk-s3"

module Minio
  class Client
    def initialize(client: nil)
      @client = client || Aws::S3::Client.new(
        endpoint: ENV.fetch("MINIO_ENDPOINT", "http://localhost:9000"),
        force_path_style: true,
        region: ENV.fetch("MINIO_REGION", "us-east-1"),
        credentials: Aws::Credentials.new(ENV["MINIO_ACCESS_KEY"], ENV["MINIO_SECRET_KEY"])
      )
    end

    def put_object(bucket:, key:, body:, content_type:)
      @client.put_object(bucket: bucket, key: key, body: body, content_type: content_type)
    end

    def delete_object(bucket:, key:)
      @client.delete_object(bucket: bucket, key: key)
    end

    def copy_object(bucket:, key:, source_bucket:, source_key:)
      @client.copy_object(bucket: bucket, key: key, copy_source: "#{source_bucket}/#{source_key}")
    end

    def stat_object(bucket:, key:)
      response = @client.head_object(bucket: bucket, key: key)
      { size: response.content_length, content_type: response.content_type, etag: response.etag }
    rescue Aws::S3::Errors::NotFound, Aws::S3::Errors::NoSuchKey
      nil
    end

    def list_objects(bucket:, prefix: nil)
      @client.list_objects_v2(bucket: bucket, prefix: prefix).contents.map do |object|
        { key: object.key, size: object.size, last_modified: object.last_modified, etag: object.etag }
      end
    end

    def presigned_get_url(bucket:, key:, expires_in: 300)
      presigner_client = if ENV["MINIO_PUBLIC_ENDPOINT"].present?
                           Aws::S3::Client.new(
                             endpoint: ENV["MINIO_PUBLIC_ENDPOINT"], force_path_style: true,
                             region: ENV.fetch("MINIO_REGION", "us-east-1"),
                             credentials: Aws::Credentials.new(ENV["MINIO_ACCESS_KEY"], ENV["MINIO_SECRET_KEY"])
                           )
                         else
                           @client
                         end
      Aws::S3::Presigner.new(client: presigner_client).presigned_url(
        :get_object, bucket: bucket, key: key, expires_in: expires_in
      )
    end
  end
end
