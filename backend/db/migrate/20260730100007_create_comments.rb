# frozen_string_literal: true

class CreateComments < ActiveRecord::Migration[8.1]
  def change
    create_table :comments do |t|
      t.references :organization, null: false, foreign_key: true
      t.references :publication, null: false, foreign_key: true
      t.references :social_account, null: false, foreign_key: true
      t.string :platform, null: false
      t.string :external_comment_id, null: false
      t.string :author_name
      t.string :author_external_id
      t.text :body, null: false
      t.boolean :replied, null: false, default: false
      t.text :reply_body
      t.datetime :replied_at
      t.datetime :posted_at
      t.jsonb :metadata, null: false, default: {}
      t.timestamps
    end
    add_index :comments, %i[social_account_id external_comment_id], unique: true
  end
end
