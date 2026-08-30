# frozen_string_literal: true
module Videos
  class Restore
    include Interactor
    def call
      video = context.organization.videos.find_by(id: context.video_id)
      return context.fail!(error_code: "not_found", error_message: "Video not found") unless video
      return context.fail!(error_code: "invalid_state", error_message: "Only archived videos can be restored") unless video.status == "archived"
      video.update!(status: "draft"); context.video = video
    end
  end
end
