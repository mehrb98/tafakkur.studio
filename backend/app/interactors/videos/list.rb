# frozen_string_literal: true
module Videos
  class List
    include Interactor
    def call
      scope = context.organization.videos
      scope = scope.where(status: context.status) if context.status.present?
      context.videos = scope.order(created_at: :desc)
    end
  end
end
