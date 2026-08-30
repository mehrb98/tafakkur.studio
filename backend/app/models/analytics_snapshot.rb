# frozen_string_literal: true

class AnalyticsSnapshot < ApplicationRecord
  belongs_to :organization
  belongs_to :social_account, optional: true
  belongs_to :publication, optional: true
  validates :platform, :metric_date, presence: true
end
