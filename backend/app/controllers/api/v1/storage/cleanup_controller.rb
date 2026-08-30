# frozen_string_literal: true

module Api
  module V1
    module Storage
      class CleanupController < BaseController
        def recommendations
          authorize :storage, :cleanup_recommendations?

          if params[:refresh] == "true" || current_organization.storage_cleanup_recommendations.where(status: "pending").none?
            result = ::Storage::RunCleanupAnalysis.call(organization: current_organization)
            return render_interactor_error(result) if result.failure?
          end

          recommendations = current_organization
            .storage_cleanup_recommendations
            .where(status: "pending")
            .order(score: :desc)

          render json: { data: recommendations.map { |rec| serialize_recommendation(rec) } }
        end

        def execute
          authorize :storage, :cleanup_execute?

          result = ::Storage::Cleanup.call(
            organization: current_organization,
            file_ids: params.require(:file_ids),
            action: params.require(:action),
            recommendation_ids: params[:recommendation_ids]
          )
          return render_interactor_error(result) if result.failure?

          render json: { data: StorageFileSerializer.many(result.files) }
        end

        private

        def serialize_recommendation(rec)
          files = current_organization.storage_files.where(id: rec.file_ids)
          {
            id: rec.id,
            category: rec.category,
            reclaimable_bytes: rec.total_bytes,
            total_bytes: rec.total_bytes,
            recommendation: rec.recommendation,
            status: rec.status,
            score: rec.score,
            files: StorageFileSerializer.many(files)
          }
        end
      end
    end
  end
end
