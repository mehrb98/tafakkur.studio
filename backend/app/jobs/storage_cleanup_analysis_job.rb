# frozen_string_literal: true

class StorageCleanupAnalysisJob < ApplicationJob
  queue_as :low

  def perform(organization_id)
    organization = Organization.find(organization_id)
    Storage::RunCleanupAnalysis.call(organization: organization)
  end
end
