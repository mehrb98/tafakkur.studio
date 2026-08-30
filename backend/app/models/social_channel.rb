# frozen_string_literal: true

class SocialChannel < ApplicationRecord
  belongs_to :organization
  belongs_to :social_account
  has_many :publications, dependent: :nullify
  validates :name, presence: true
end
