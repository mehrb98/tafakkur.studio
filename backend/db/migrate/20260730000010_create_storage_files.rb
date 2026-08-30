# frozen_string_literal: true

class CreateStorageFiles < ActiveRecord::Migration[8.1]
  def change
    create_table :storage_files do |t|
      t.references :organization, null: false, foreign_key: true
      t.string :bucket, null: false
      t.string :object_key, null: false
      t.string :filename, null: false
      t.string :file_type, null: false
      t.string :mime_type
      t.bigint :size_bytes, null: false, default: 0
      t.string :status, null: false, default: "ready"
      t.string :checksum
      t.string :source, default: "upload"
      t.jsonb :metadata, null: false, default: {}
      t.timestamps
    end

    add_index :storage_files, %i[organization_id bucket]
    add_index :storage_files, %i[organization_id status]
    add_index :storage_files, :checksum
    add_index :storage_files, %i[bucket object_key], unique: true
  end
end
