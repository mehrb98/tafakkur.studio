# frozen_string_literal: true

module Storage
  class Archive
    include Interactor

    def call
      file = context.organization.storage_files.find_by(id: context.file_id)
      return context.fail!(error_code: "not_found", error_message: "Storage file not found") unless file

      file.update!(status: "archived")
      context.storage_file = file
      ComputeUsage.call(organization: context.organization)
    end
  end
end
