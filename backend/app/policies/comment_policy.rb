# frozen_string_literal: true
class CommentPolicy < ApplicationPolicy
  def index? = view?
  def sync? = manage?
  def reply? = manage?
  private
  def view? = user.has_permission?("comments.view")
  def manage? = user.has_permission?("comments.manage")
end
