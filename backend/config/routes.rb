# frozen_string_literal: true

Rails.application.routes.draw do
  get "up" => "rails/health#show", as: :rails_health_check
  get "health", to: "health#show"

  namespace :api do
    api_version(module: "V1", path: { value: "v1" }, defaults: { format: :json }) do
      scope :auth do
        post "sign_in", to: "auth#sign_in"
        delete "sign_out", to: "auth#sign_out"
        post "refresh", to: "auth#refresh"
        get "me", to: "auth#me"
      end
      namespace :storage do
        get "overview", to: "overview#show"
        get "files", to: "files#index"
        post "files", to: "files#create"
        post "files/:id/signed_url", to: "files#signed_url"
        post "files/:id/archive", to: "files#archive"
        post "files/:id/restore", to: "files#restore"
        patch "files/:id", to: "files#update"
        delete "files/:id", to: "files#destroy"
        get "buckets", to: "buckets#index"
        get "usage", to: "usage#show"
        get "cleanup/recommendations", to: "cleanup#recommendations"
        post "cleanup/execute", to: "cleanup#execute"
        get "settings/lifecycle", to: "settings#show"
        patch "settings/lifecycle", to: "settings#update"
      end
      resources :videos, only: %i[index show create update destroy] do
        member { post :archive; post :restore }
        collection { post :generate }
      end
      post "ai/callbacks/generations/:job_id", to: "ai_callbacks#generation"
      resources :social_accounts, path: "social/accounts", only: %i[index create destroy] do
        member { post :refresh }
      end
      resources :publications, only: %i[index show create]
      get "analytics/overview", to: "analytics#overview"
      get "analytics/snapshots", to: "analytics#snapshots"
      post "analytics/sync", to: "analytics#sync"
      resources :comments, only: %i[index] do
        collection { post :sync }
        member { post :reply }
      end
    end
  end
end
