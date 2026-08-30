# frozen_string_literal: true
class PublishVideoJob < ApplicationJob
  queue_as :default
  def perform(organization_id, attributes) = Publications::Publish.call(organization: Organization.find(organization_id), **attributes.symbolize_keys)
end
