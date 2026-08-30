# frozen_string_literal: true
module Publications
  class CreateRecord
    include Interactor
    def call
      channel = context.social_channel_id.present? && context.social_account.social_channels.find_by(id: context.social_channel_id)
      return context.fail!(error_code: "not_found", error_message: "Social channel not found") if context.social_channel_id.present? && !channel
      publication = context.organization.publications.create(video: context.video, social_account: context.social_account, social_channel: channel, platform: context.social_account.platform, title: context.title.presence || context.video.title, description: context.description.presence || context.video.description, status: "pending")
      return context.fail!(error_code: "validation_error", error_message: publication.errors.full_messages.to_sentence) unless publication.persisted?
      context.publication = publication
    end
  end
end
