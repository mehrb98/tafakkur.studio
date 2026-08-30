# frozen_string_literal: true

class Permission < ApplicationRecord
  STORAGE_KEYS = %w[storage.view storage.upload storage.delete storage.manage].freeze
  PLATFORM_KEYS = %w[videos.view videos.manage videos.generate social.view social.manage social.publish analytics.view analytics.sync comments.view comments.manage].freeze
  ALL_KEYS = (STORAGE_KEYS + PLATFORM_KEYS).freeze

  has_many :organization_memberships, dependent: :restrict_with_exception
  has_many :users, through: :organization_memberships

  validates :key, presence: true, uniqueness: true
end
