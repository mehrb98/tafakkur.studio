# frozen_string_literal: true

class Video < ApplicationRecord
  STATUSES = %w[draft generating generated ready published failed archived].freeze
  belongs_to :organization
  belongs_to :storage_file, optional: true
  belongs_to :thumbnail_storage_file, class_name: "StorageFile", optional: true
  has_many :video_generation_jobs, dependent: :destroy
  has_many :publications, dependent: :restrict_with_exception
  validates :title, presence: true
  validates :status, inclusion: { in: STATUSES }
end
