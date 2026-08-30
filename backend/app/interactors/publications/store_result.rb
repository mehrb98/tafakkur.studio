# frozen_string_literal: true
module Publications
  class StoreResult
    include Interactor
    def call
      context.publication.update!(context.platform_result.slice(:external_publication_id, :published_at, :metadata).merge(status: "published", error_message: nil))
      context.video.update!(status: "published", published_at: context.publication.published_at)
    end
  end
end
