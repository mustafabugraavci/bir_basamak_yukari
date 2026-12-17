#include <stdio.h>

static int is_ws(unsigned char c) {
    return c == ' ' || (c >= '\t' && c <= '\r');
}

int main(int argc, char **argv) {
    if (argc < 2) return 1;
    FILE *f = fopen(argv[1], "rb");
    if (!f) return 1;

    unsigned char buf[65536];
    unsigned long long words = 0;
    int in_word = 0;
    size_t n;

    while ((n = fread(buf, 1, sizeof(buf), f)) > 0) {
        for (size_t i = 0; i < n; i++) {
            if (is_ws(buf[i])) {
                in_word = 0;
            } else if (!in_word) {
                in_word = 1;
                words++;
            }
        }
    }

    fclose(f);
    printf("%llu\n", words);
    return 0;
}
