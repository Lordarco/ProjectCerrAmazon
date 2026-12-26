const fotosCerrado = [
        "https://lh3.googleusercontent.com/d/1br_Afk7uwuJk3GKN-K1HypNplZgADSPR=w1000",
        "https://lh3.googleusercontent.com/d/1afS13DgWJ6fzwZPwskt9nXg9NB0k3hYR=w1000",
        "https://lh3.googleusercontent.com/d/1TxYpuV4UzNzkjxYXNVr8gHhF7oBYnuDJ=w1000",
        "https://lh3.googleusercontent.com/d/1d1pKBw6ZLrSSP7-riCBG8OMJsb6uh7UX=w1000",
        "https://lh3.googleusercontent.com/d/1a7wLc0YdUHeP2OMxIeYb7nKTkz24Pyeh=w1000",
        "https://lh3.googleusercontent.com/d/1GpCEAqcwvmABAqz1UKtp5jVa7XsNCnoD=w1000",
        "https://lh3.googleusercontent.com/d/15EN34cFUei6OadIRlWSvFgFwRJlYIqRZ=w1000",
        "https://lh3.googleusercontent.com/d/1JOeWHWiJSJQuYnUeweVVYxYMeuMWUWe-=w1000",
      ];
const fotosAmazonia = [
        "https://lh3.googleusercontent.com/d/1AL20gq9zoLF4ib301MrjKkKRqETew8ST=w1000",
        "https://lh3.googleusercontent.com/d/1g1KfD5rxy9RjjLPndXyGpXy0ISyGBGyt=w1000",
        "https://lh3.googleusercontent.com/d/1FTeTa9nj6N0bievHcVXDTtD-t99HGRRV=w1000",
        "https://lh3.googleusercontent.com/d/1u34f7leFXImImS5gwk5jSgyLpFlDB2_K=w1000",
        "https://lh3.googleusercontent.com/d/1B0Z1CFl_kBTIy568tpk3F178J9qWllvr=w1000",
        "https://lh3.googleusercontent.com/d/1PH6vqfHFsc9ZmgzfmdV5Ap1iQqW-99fd=w1000",
        "https://lh3.googleusercontent.com/d/1kknKu8tPSG60HnEG5wXNGu34KApg9ozL=w1000",
      ];
montarCarrossel("carrossel-cerrado", fotosCerrado, (item) =>
  item.startsWith("http") ? item : `../assets/images/cerrado/${encodeURIComponent(item)}`,
);
montarCarrossel("carrossel-amazonia", fotosAmazonia, (item) =>
  item.startsWith("http") ? item : `../assets/images/amazonia/${encodeURIComponent(item)}`,
);
