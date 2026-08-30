# frozen_string_literal: true

class CreateStorageUsages < ActiveRecord::Migration[8.1]
  def change
    create_table :storage_usages do |t|
      t.references :organization, null: false, foreign_key: true, index: { unique: true }
      t.bigint :total_bytes, null: false, default: 0
      t.bigint :video_bytes, null: false, default: 0
      t.bigint :image_bytes, null: false, default: 0
      t.bigint :audio_bytes, null: false, default: 0
      t.bigint :subtitle_bytes, null: false, default: 0
      t.bigint :thumbnail_bytes, null: false, default: 0
      t.bigint :temporary_bytes, null: false, default: 0
      t.integer :file_count, null: false, default: 0
      t.timestamps
    end
  end
end
