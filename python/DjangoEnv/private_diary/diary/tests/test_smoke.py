from django.test import TestCase
from django.urls import reverse_lazy


# 主要な画面が表示できるかだけを確かめるスモークテスト
class TestPagesOpen(TestCase):
    def test_index(self):
        response = self.client.get(reverse_lazy('diary:index'))
        self.assertEqual(response.status_code, 200)

    def test_inquiry(self):
        response = self.client.get(reverse_lazy('diary:inquiry'))
        self.assertEqual(response.status_code, 200)

    def test_login(self):
        response = self.client.get(reverse_lazy('account_login'))
        self.assertEqual(response.status_code, 200)

    def test_diary_list_requires_login(self):
        response = self.client.get(reverse_lazy('diary:diary_list'))
        self.assertEqual(response.status_code, 302)
