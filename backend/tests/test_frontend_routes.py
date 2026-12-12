"""The built React app routes pages in the browser, so the server must answer those addresses with index.html."""

import pytest
from fastapi.testclient import TestClient

from app.main import create_app

from .conftest import make_settings

SHELL = '<!doctype html><title>EduMatch test shell</title>'


@pytest.fixture
def web(tmp_path):
    dist = tmp_path / 'dist'
    (dist / 'assets').mkdir(parents=True)
    (dist / 'index.html').write_text(SHELL, encoding='utf-8')
    (dist / 'assets' / 'app.js').write_text('console.log(1)', encoding='utf-8')
    # No "with": static serving needs neither the database nor the model, so startup is not run.
    return TestClient(create_app(make_settings(tmp_path, frontend_dist=dist)))


@pytest.mark.parametrize('path', ['/', '/how-it-works', '/our-approach', '/dev', '/team', '/dev/'])
def test_page_addresses_serve_the_app(web, path):
    response = web.get(path)
    assert response.status_code == 200
    assert response.text == SHELL


def test_real_files_are_served_as_themselves(web):
    assert web.get('/assets/app.js').text == 'console.log(1)'


@pytest.mark.parametrize('path', ['/assets/missing.js', '/missing.png', '/api/nothing', '/api'])
def test_missing_files_and_api_routes_stay_404(web, path):
    response = web.get(path)
    assert response.status_code == 404
    assert response.text != SHELL
