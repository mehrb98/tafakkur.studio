# frozen_string_literal: true

class User < ApplicationRecord
  devise :database_authenticatable, :recoverable, :trackable

  belongs_to :organization
  has_many :organization_memberships, dependent: :destroy
  has_many :permissions, through: :organization_memberships
  has_many :refresh_tokens, dependent: :destroy

  validates :email, presence: true,
                    format: { with: URI::MailTo::EMAIL_REGEXP },
                    uniqueness: { case_sensitive: false }
  validates :name, presence: true
  validates :password, length: { minimum: 8 }, if: :password_required?

  before_validation :normalize_email

  def permission_keys
    permissions.pluck(:key)
  end

  def has_permission?(key)
    permission_keys.include?(key.to_s)
  end

  protected

  def password_required?
    !persisted? || password.present?
  end

  private

  def normalize_email
    self.email = email.to_s.downcase.strip
  end
end
