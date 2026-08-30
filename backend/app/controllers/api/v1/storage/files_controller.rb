# frozen_string_literal: true

module Api
  module V1
    module Storage
      class FilesController < BaseController
        def index
          authorize :storage, :index?

          result = ::Storage::ListFiles.call(
            organization: current_organization,
            **list_params
          )
          return render_interactor_error(result) if result.failure?

          render json: {
            data: {
              files: StorageFileSerializer.many(result.files),
              meta: result.pagination
            }
          }
        end

        def create
          authorize :storage, :create?

          result = ::Storage::Upload.call(
            organization: current_organization,
            file: params.require(:file),
            type: params.require(:type),
            source: params[:source]
          )
          return render_interactor_error(result) if result.failure?

          render json: { data: StorageFileSerializer.one(result.storage_file) }, status: :created
        end

        def signed_url
          authorize :storage, :show?

          result = ::Storage::GenerateSignedUrl.call(
            organization: current_organization,
            file_id: params[:id],
            expires_in: params[:expires_in]
          )
          return render_interactor_error(result) if result.failure?

          render json: {
            data: {
              file: StorageFileSerializer.one(result.storage_file),
              url: result.url
            }
          }
        end

        def archive
          authorize :storage, :archive?
          render_file_result(::Storage::Archive.call(organization: current_organization, file_id: params[:id]))
        end

        def restore
          authorize :storage, :restore?
          render_file_result(::Storage::Restore.call(organization: current_organization, file_id: params[:id]))
        end

        def update
          authorize :storage, :update?
          render_file_result(
            ::Storage::Rename.call(
              organization: current_organization,
              file_id: params[:id],
              filename: params.require(:filename)
            )
          )
        end

        def destroy
          authorize :storage, :destroy?

          result = ::Storage::Delete.call(organization: current_organization, file_id: params[:id])
          return render_interactor_error(result) if result.failure?

          head :no_content
        end

        private

        def list_params
          params.permit(:q, :file_type, :status, :bucket, :sort, :direction, :page, :per_page)
                .to_h
                .symbolize_keys
        end

        def render_file_result(result)
          return render_interactor_error(result) if result.failure?

          render json: { data: StorageFileSerializer.one(result.storage_file) }
        end
      end
    end
  end
end
