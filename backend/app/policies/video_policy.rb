# frozen_string_literal: true
class VideoPolicy < ApplicationPolicy
  def index? = view?
  def show? = view?
  def create? = manage?
  def update? = manage?
  def destroy? = manage?
  def archive? = manage?
  def restore? = manage?
  def generate? = user.has_permission?("videos.generate")
  private
  def view? = user.has_permission?("videos.view")
  def manage? = user.has_permission?("videos.manage")
end
