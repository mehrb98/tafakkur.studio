# frozen_string_literal: true

class VideoGenerationJob < ApplicationRecord
  STATUSES = %w[queued running completed failed].freeze
  belongs_to :organization
  belongs_to :video
  validates :status, inclusion: { in: STATUSES }
end
