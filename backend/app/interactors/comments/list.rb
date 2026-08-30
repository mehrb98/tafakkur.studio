# frozen_string_literal: true
module Comments
  class List
    include Interactor
    def call
      scope = context.organization.comments.order(posted_at: :desc)
      scope = scope.where(publication_id: context.publication_id) if context.publication_id.present?
      context.comments = scope
    end
  end
end
