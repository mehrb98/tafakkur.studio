# frozen_string_literal: true

class StorageCleanupRecommendation < ApplicationRecord
  CATEGORIES = %w[duplicates unused_renders stale_temporary failed_generations].freeze
  STATUSES = %w[pending executed dismissed].freeze

  belongs_to :organization

  validates :category, inclusion: { in: CATEGORIES }
  validates :status, inclusion: { in: STATUSES }
end
