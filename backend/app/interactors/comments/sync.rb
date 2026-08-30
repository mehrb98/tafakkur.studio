# frozen_string_literal: true

module Comments
  class Sync
    include Interactor

    def call
      publications = resolve_publications
      return context.fail!(error_code: "not_found", error_message: "No publications found to sync") if publications.empty?

      publications.find_each do |publication|
        Social::AdapterFactory.for(publication.platform).fetch_comments(publication).each do |item|
          comment = publication.comments.find_or_initialize_by(
            social_account: publication.social_account,
            external_comment_id: item[:external_comment_id]
          )
          comment.assign_attributes(
            item.merge(organization: context.organization, platform: publication.platform)
          )
          comment.save!
        end
      end

      context.publications = publications
    rescue StandardError => e
      context.fail!(error_code: "comments_sync_failed", error_message: e.message)
    end

    private

    def resolve_publications
      scope = context.organization.publications
      if context.publication_id.present?
        scope.where(id: context.publication_id)
      elsif context.social_account_id.present?
        scope.where(social_account_id: context.social_account_id)
      else
        scope.none
      end
    end
  end
end
