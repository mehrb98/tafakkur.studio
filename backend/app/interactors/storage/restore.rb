# frozen_string_literal: true

module Storage
  class Restore
    include Interactor

    def call
      file = context.organization.storage_files.archived.find_by(id: context.file_id)
      return context.fail!(error_code: "not_found", error_message: "Archived storage file not found") unless file

      file.update!(status: "ready")
      context.storage_file = file
      ComputeUsage.call(organization: context.organization)
    end
  end
end
