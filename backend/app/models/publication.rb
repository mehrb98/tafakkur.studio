# frozen_string_literal: true

class Publication < ApplicationRecord
  STATUSES = %w[pending uploading published failed scheduled].freeze
  belongs_to :organization
  belongs_to :video
  belongs_to :social_account
  belongs_to :social_channel, optional: true
  has_many :analytics_snapshots, dependent: :nullify
  has_many :comments, dependent: :destroy
  validates :platform, presence: true
  validates :status, inclusion: { in: STATUSES }
end
