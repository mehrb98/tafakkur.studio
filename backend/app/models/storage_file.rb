# frozen_string_literal: true

class StorageFile < ApplicationRecord
  STATUSES = %w[ready archived deleted processing failed].freeze
  FILE_TYPES = %w[video image audio subtitle thumbnail temporary].freeze
  SOURCES = %w[upload ai_render publish].freeze

  belongs_to :organization

  scope :ready, -> { where(status: "ready") }
  scope :archived, -> { where(status: "archived") }
  scope :deleted, -> { where(status: "deleted") }
  scope :for_org, ->(organization) { where(organization: organization) }

  validates :bucket, :object_key, :filename, presence: true
  validates :file_type, inclusion: { in: FILE_TYPES }
  validates :status, inclusion: { in: STATUSES }
  validates :source, inclusion: { in: SOURCES }, allow_nil: true
  validates :object_key, uniqueness: { scope: :bucket }
  validates :size_bytes, numericality: { greater_than_or_equal_to: 0 }
end
