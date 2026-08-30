# frozen_string_literal: true

module Api
  module V1
    module Storage
      class BucketsController < BaseController
        def index
          authorize :storage, :buckets?

          result = ::Storage::ListBuckets.call(organization: current_organization)
          return render_interactor_error(result) if result.failure?

          render json: {
            data: result.buckets.map do |bucket|
              {
                id: bucket[:name],
                name: bucket[:name],
                file_count: bucket[:file_count],
                size: bucket[:total_bytes],
                total_bytes: bucket[:total_bytes]
              }
            end
          }
        end
      end
    end
  end
end
