# frozen_string_literal: true
module Comments
  class Reply
    include Interactor
    def call
      comment = context.organization.comments.find_by(id: context.comment_id)
      return context.fail!(error_code: "not_found", error_message: "Comment not found") unless comment
      Social::AdapterFactory.for(comment.platform).reply_to_comment(comment, context.body)
      comment.update!(replied: true, reply_body: context.body, replied_at: Time.current); context.comment = comment
    rescue StandardError => e
      context.fail!(error_code: "reply_failed", error_message: e.message)
    end
  end
end
