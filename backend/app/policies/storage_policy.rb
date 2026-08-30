# frozen_string_literal: true

class StoragePolicy < ApplicationPolicy
  def index?
    view?
  end

  def show?
    view?
  end

  def overview?
    view?
  end

  def buckets?
    view?
  end

  def usage?
    view?
  end

  def create?
    upload?
  end

  def upload?
    user.has_permission?("storage.upload")
  end

  def destroy?
    delete?
  end

  def cleanup_execute?
    delete?
  end

  def archive?
    manage?
  end

  def restore?
    manage?
  end

  def manage?
    user.has_permission?("storage.manage")
  end

  def settings?
    manage?
  end

  def cleanup_recommendations?
    manage?
  end

  def update?
    manage?
  end

  private

  def view?
    user.has_permission?("storage.view")
  end

  def delete?
    user.has_permission?("storage.delete")
  end
end
