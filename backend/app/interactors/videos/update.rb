# frozen_string_literal: true
module Videos
  class Update
    include Interactor
    def call
      video = context.organization.videos.find_by(id: context.video_id)
      return context.fail!(error_code: "not_found", error_message: "Video not found") unless video
      return context.fail!(error_code: "validation_error", error_message: video.errors.full_messages.to_sentence) unless video.update(context.attributes.to_h.slice(*Video.column_names.map(&:to_sym)))
      context.video = video
    end
  end
end
