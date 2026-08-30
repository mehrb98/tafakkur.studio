# frozen_string_literal: true

module Api
  module V1
    class AuthController < BaseController
      include ActionController::Cookies

      REFRESH_COOKIE = :refresh_token

      skip_before_action :authenticate_request!, only: %i[sign_in refresh]
      skip_before_action :set_current_tenant, only: %i[sign_in refresh]

      def sign_in
        result = Auth::Login.call(
          email: params.require(:email),
          password: params.require(:password)
        )
        return render_interactor_error(result) if result.failure?

        set_refresh_cookie(result.refresh_token, result.refresh_record.expires_at)

        render json: {
          data: {
            access_token: result.access_token,
            token_type: "Bearer",
            expires_in: JwtService::ACCESS_TOKEN_TTL.to_i,
            user: user_payload(result.user)
          }
        }, status: :created
      end

      def sign_out
        Auth::Logout.call(
          user: current_user,
          raw_token: cookies[REFRESH_COOKIE],
          access_payload: @current_access_payload || JwtService.decode(bearer_token)
        )
        cookies.delete(REFRESH_COOKIE, path: cookie_path)
        head :no_content
      end

      def refresh
        result = Auth::RefreshToken.call(raw_token: cookies[REFRESH_COOKIE])
        if result.failure?
          cookies.delete(REFRESH_COOKIE, path: cookie_path)
          return render_interactor_error(result)
        end

        set_refresh_cookie(result.refresh_token, result.refresh_record.expires_at)

        render json: {
          data: {
            access_token: result.access_token,
            token_type: "Bearer",
            expires_in: JwtService::ACCESS_TOKEN_TTL.to_i
          }
        }
      end

      def me
        result = Users::ShowProfile.call(current_user: current_user)
        return render_interactor_error(result) if result.failure?

        render json: {
          data: {
            user: user_payload(result.user).merge(permissions: result.permissions)
          }
        }
      end

      private

      def set_refresh_cookie(raw_token, expires_at)
        cookies[REFRESH_COOKIE] = {
          value: raw_token,
          httponly: true,
          secure: Rails.env.production?,
          same_site: :lax,
          path: cookie_path,
          expires: expires_at
        }
      end

      def cookie_path
        "/api/v1/auth"
      end

      def user_payload(user)
        {
          id: user.id,
          email: user.email,
          name: user.name,
          organization_id: user.organization_id,
          permissions: user.permission_keys
        }
      end
    end
  end
end
