# frozen_string_literal: true

class CreateSocialAccounts < ActiveRecord::Migration[8.1]
  def change
    create_table :social_accounts do |t|
      t.references :organization, null: false, foreign_key: true
      t.string :platform, null: false
      t.string :account_name, null: false
      t.string :external_account_id
      t.text :access_token
      t.text :refresh_token
      t.datetime :token_expires_at
      t.string :scopes, array: true, null: false, default: []
      t.string :status, null: false, default: "connected"
      t.jsonb :metadata, null: false, default: {}
      t.timestamps
    end
    add_index :social_accounts, %i[organization_id platform external_account_id], unique: true, name: "index_social_accounts_on_org_platform_external"
  end
end
