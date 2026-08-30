# frozen_string_literal: true
class PublicationPolicy < ApplicationPolicy
  def index? = view?
  def show? = view?
  def create? = user.has_permission?("social.publish")
  private
  def view? = user.has_permission?("social.view")
end
