# frozen_string_literal: true

class RefreshToken < ApplicationRecord
  belongs_to :user

  DEFAULT_TTL = 7.days

  validates :token_digest, presence: true, uniqueness: true
  validates :expires_at, presence: true

  scope :active, -> { where(revoked_at: nil).where("expires_at > ?", Time.current) }

  before_create :ensure_token_digest

  def self.digest(raw_token)
    Digest::SHA256.hexdigest(raw_token)
  end

  # Issues a new refresh token. Returns [raw_token, record]; only the digest
  # is persisted so a database leak never exposes usable tokens.
  def self.issue!(user:)
    raw = SecureRandom.urlsafe_base64(64)

    record = create!(
      user: user,
      token_digest: digest(raw),
      jti: SecureRandom.uuid,
      expires_at: DEFAULT_TTL.from_now
    )

    [raw, record]
  end

  def self.find_by_raw_token(raw_token)
    find_by(token_digest: digest(raw_token.to_s))
  end

  def matches?(raw)
    return false if raw.blank?

    ActiveSupport::SecurityUtils.secure_compare(token_digest, self.class.digest(raw))
  end

  def active?
    revoked_at.nil? && expires_at.future?
  end

  def revoke!
    update!(revoked_at: Time.current)
  end

  private

  def ensure_token_digest
    return if token_digest.present?

    self.token_digest = self.class.digest(SecureRandom.urlsafe_base64(64))
  end
end
