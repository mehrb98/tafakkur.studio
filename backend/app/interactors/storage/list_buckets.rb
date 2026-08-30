# frozen_string_literal: true

module Storage
  class ListBuckets
    include Interactor

    def call
      grouped = context.organization.storage_files.where.not(status: "deleted").group(:bucket).select("bucket, COUNT(*) AS file_count, COALESCE(SUM(size_bytes), 0) AS total_bytes")
      stats = grouped.index_by(&:bucket)
      context.buckets = StorageBucketResolver.all.map do |bucket|
        row = stats[bucket]
        { name: bucket, file_count: row&.file_count.to_i, total_bytes: row&.total_bytes.to_i }
      end
    end
  end
end
