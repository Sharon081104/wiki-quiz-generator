import requests
from bs4 import BeautifulSoup

def scrape_wikipedia(url):
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
    }
    try:
        response = requests.get(url, headers=headers)
        if response.status_code != 200:
            return None, None
            
        soup = BeautifulSoup(response.text, 'html.parser')
        title = soup.find('h1', id='firstHeading').text
        
        # Get all paragraphs
        paragraphs = soup.find_all('p')
        content = " ".join([p.text for p in paragraphs])
        
        return title, content
    except Exception as e:
        print(f"Scraper error: {e}")
        return None, None