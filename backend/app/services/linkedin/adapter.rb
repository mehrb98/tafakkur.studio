# frozen_string_literal: true

module Linkedin
  class Adapter < Social::Adapter
    def connect_url(state:)
      "http://localhost:3000/oauth/linkedin?state=#{state}"
    end

    def exchange_token(code: nil, account_name:)
      {
        external_account_id: "linkedin-#{account_name.to_s.parameterize}",
        access_token: "dev-linkedin-access",
        refresh_token: "dev-linkedin-refresh",
        token_expires_at: 30.days.from_now,
        scopes: %w[publish analytics comments]
      }
    end

    def upload_and_publish(publication, video_file_url)
      {
        external_publication_id: "linkedin-#{publication.id}-#{SecureRandom.hex(4)}",
        published_at: Time.current,
        metadata: { video_file_url: video_file_url, mocked: true }
      }
    end

    def fetch_analytics(account, from:, to:)
      Social::MockMetrics.analytics_for(account, from: from, to: to)
    end

    def fetch_comments(publication)
      Social::MockMetrics.comments_for(publication)
    end

    def reply_to_comment(comment, body)
      { external_comment_id: comment.external_comment_id, body: body, replied_at: Time.current }
    end
  end
end
