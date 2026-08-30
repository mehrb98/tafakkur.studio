# frozen_string_literal: true
class AnalyticsSyncJob < ApplicationJob
  queue_as :default
  def perform(organization_id, social_account_id) = Analytics::Sync.call(organization: Organization.find(organization_id), social_account_id: social_account_id)
end
