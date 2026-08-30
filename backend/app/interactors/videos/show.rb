# frozen_string_literal: true
module Videos
  class Show
    include Interactor
    def call
      context.video = context.organization.videos.find_by(id: context.video_id)
      context.fail!(error_code: "not_found", error_message: "Video not found") unless context.video
    end
  end
end
