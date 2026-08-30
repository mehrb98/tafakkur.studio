# frozen_string_literal: true
class CommentsSyncJob < ApplicationJob
  queue_as :default
  def perform(organization_id, publication_id) = Comments::Sync.call(organization: Organization.find(organization_id), publication_id: publication_id)
end
