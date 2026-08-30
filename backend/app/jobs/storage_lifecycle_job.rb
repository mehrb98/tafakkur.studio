# frozen_string_literal: true

class StorageLifecycleJob < ApplicationJob
  queue_as :low

  def perform
    Organization.find_each do |organization|
      result = Storage::RunCleanupAnalysis.call(organization: organization)
      next if result.failure? || !organization.storage_lifecycle_rule&.auto_apply

      candidates = %i[stale_temporary failed_generations].flat_map { |category| result.candidates[category] }.uniq(&:id)
      Storage::Cleanup.call(organization: organization, file_ids: candidates.map(&:id), action: "delete") if candidates.any?
    end
  end
end
