# 自動テスト用の設定。PostgreSQLの代わりにメモリ上のSQLiteを使う。
# 使い方: python manage.py test diary --settings=private_diary.settings_test
from .settings_dev import *  # noqa: F401,F403

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': ':memory:',
    }
}

# テスト中はメールを送らない
EMAIL_BACKEND = 'django.core.mail.backends.locmem.EmailBackend'
