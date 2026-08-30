# frozen_string_literal: true
module Publications
  class Publish
    include Interactor::Organizer
    organize Videos::ValidatePublishable, SocialAccounts::Validate, Publications::CreateRecord, Publications::UploadMedia, Publications::PublishToPlatform, Publications::StoreResult, Analytics::QueueSync
  end
end
