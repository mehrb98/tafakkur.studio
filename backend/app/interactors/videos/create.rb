# frozen_string_literal: true

module Videos
  class Create
    include Interactor

    def call
      video = context.organization.videos.create(attributes.merge(status: "draft"))
      return context.fail!(error_code: "validation_error", error_message: video.errors.full_messages.to_sentence) unless video.persisted?

      context.video = video
    end

    private

    def attributes
      context.attributes.to_h.slice(:title, :description, :topic, :style, :language, :script, :storyboard, :seo_metadata, :tags, :category)
    end
  end
end
