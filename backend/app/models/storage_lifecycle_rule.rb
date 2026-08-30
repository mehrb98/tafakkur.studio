# frozen_string_literal: true

class StorageLifecycleRule < ApplicationRecord
  belongs_to :organization

  validates :temporary_retention_days, :failed_retention_days, :unused_archive_days,
            presence: true, numericality: { only_integer: true, greater_than: 0 }
  validates :organization_id, uniqueness: true
end
