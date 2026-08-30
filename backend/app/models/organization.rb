# frozen_string_literal: true

class Organization < ApplicationRecord
  has_many :users, dependent: :restrict_with_exception
  has_many :organization_memberships, dependent: :destroy
  has_many :storage_files, dependent: :destroy
  has_one :storage_usage, dependent: :destroy
  has_one :storage_lifecycle_rule, dependent: :destroy
  has_many :storage_cleanup_recommendations, dependent: :destroy
  has_many :videos, dependent: :destroy
  has_many :video_generation_jobs, dependent: :destroy
  has_many :social_accounts, dependent: :destroy
  has_many :social_channels, dependent: :destroy
  has_many :publications, dependent: :destroy
  has_many :analytics_snapshots, dependent: :destroy
  has_many :comments, dependent: :destroy

  validates :name, presence: true
  validates :slug, presence: true, uniqueness: true
end
