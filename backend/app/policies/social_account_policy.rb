# frozen_string_literal: true
class SocialAccountPolicy < ApplicationPolicy
  def index? = view?
  def create? = manage?
  def destroy? = manage?
  def refresh? = manage?
  private
  def view? = user.has_permission?("social.view")
  def manage? = user.has_permission?("social.manage")
end
