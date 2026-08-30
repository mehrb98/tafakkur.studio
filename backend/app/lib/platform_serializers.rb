# frozen_string_literal: true

module PlatformSerializers
  module_function
  def video(video) = attributes(video, %i[id title description status topic style language script storyboard seo_metadata tags category storage_file_id thumbnail_storage_file_id error_message generation_job_id published_at created_at updated_at])
  def video_collection(videos) = videos.map { |video| self.video(video) }
  def publication(publication) = attributes(publication, %i[id video_id social_account_id social_channel_id platform status external_publication_id title description published_at error_message metadata created_at updated_at])
  def account(account) = attributes(account, %i[id platform account_name external_account_id token_expires_at scopes status metadata created_at updated_at])
  def snapshot(snapshot) = attributes(snapshot, %i[id social_account_id publication_id platform metric_date views watch_time_seconds likes comments_count shares followers engagement_rate raw])
  def comment(comment) = attributes(comment, %i[id publication_id social_account_id platform external_comment_id author_name author_external_id body replied reply_body replied_at posted_at metadata])
  def attributes(record, fields) = record.attributes.slice(*fields.map(&:to_s))
end
