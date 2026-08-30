# frozen_string_literal: true
module Videos
  class Delete
    include Interactor
    def call
      video = context.organization.videos.find_by(id: context.video_id)
      return context.fail!(error_code: "not_found", error_message: "Video not found") unless video
      video.destroy!; context.video = video
    rescue ActiveRecord::DeleteRestrictionError
      context.fail!(error_code: "invalid_state", error_message: "Published video cannot be deleted")
    end
  end
end
