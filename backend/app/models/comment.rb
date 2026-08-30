# frozen_string_literal: true

class Comment < ApplicationRecord
  belongs_to :organization
  belongs_to :publication
  belongs_to :social_account
  validates :platform, :external_comment_id, :body, presence: true
end
