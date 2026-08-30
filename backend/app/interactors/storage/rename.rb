# frozen_string_literal: true

module Storage
  class Rename
    include Interactor

    def call
      file = context.organization.storage_files.find_by(id: context.file_id)
      return context.fail!(error_code: "not_found", error_message: "Storage file not found") unless file
      return context.fail!(error_code: "validation_error", error_message: "Filename is required") if context.filename.blank?

      file.update!(filename: context.filename)
      context.storage_file = file
    end
  end
end
