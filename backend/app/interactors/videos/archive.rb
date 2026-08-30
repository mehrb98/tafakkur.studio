# frozen_string_literal: true
module Videos
  class Archive
    include Interactor
    def call
      video = context.organization.videos.find_by(id: context.video_id)
      return context.fail!(error_code: "not_found", error_message: "Video not found") unless video
      video.update!(status: "archived"); context.video = video
    end
  end
end
