# frozen_string_literal: true

class SocialAccount < ApplicationRecord
  PLATFORMS = %w[youtube tiktok instagram linkedin facebook x].freeze
  STATUSES = %w[connected disconnected expired error].freeze
  belongs_to :organization
  has_many :social_channels, dependent: :destroy
  has_many :publications, dependent: :restrict_with_exception
  has_many :analytics_snapshots, dependent: :nullify
  has_many :comments, dependent: :restrict_with_exception
  validates :platform, inclusion: { in: PLATFORMS }
  validates :status, inclusion: { in: STATUSES }
  validates :account_name, presence: true
end
