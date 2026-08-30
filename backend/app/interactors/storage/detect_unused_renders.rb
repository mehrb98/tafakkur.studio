# frozen_string_literal: true

module Storage
  class DetectUnusedRenders
    include Interactor

    def call
      context.candidates ||= Hash.new { |hash, key| hash[key] = [] }
      rule = context.organization.storage_lifecycle_rule || context.organization.create_storage_lifecycle_rule!
      files = context.organization.storage_files.ready.where("created_at < ?", rule.unused_archive_days.days.ago)
      context.candidates[:unused_renders].concat(files.where(file_type: "temporary").or(files.where(source: "ai_render")).reject { |file| file.metadata["video_id"].present? })
    end
  end
end
