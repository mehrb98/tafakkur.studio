# frozen_string_literal: true
module Videos
  class ValidatePublishable
    include Interactor
    def call
      context.video = context.organization.videos.find_by(id: context.video_id)
      return context.fail!(error_code: "not_found", error_message: "Video not found") unless context.video
      context.fail!(error_code: "invalid_state", error_message: "Video must be ready or generated") unless context.video.status.in?(%w[ready generated])
    end
  end
end
